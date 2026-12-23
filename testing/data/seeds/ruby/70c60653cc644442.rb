class C
  @iv = 'str'
  def self.read = @iv
  def self.to_s = raise('to_s must not be called')
end

Ractor.new do
  messages = []
  begin
    C.instance_variable_get(:@iv)
  rescue Ractor::IsolationError => e
    messages << e.message
  end
  40.times do
    begin
      C.read
    rescue Ractor::IsolationError => e
      messages << e.message
    end
  end
  messages == ["can not get unshareable values from instance variables of classes/modules created by another Ractor (@iv from C)"] * 41
end.value
