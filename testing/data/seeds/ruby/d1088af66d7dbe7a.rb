port = Ractor::Port.new
r = Ractor.new(port) do |port|
  mod = Module.new
  mod.set_temporary_name('worker_module')
  mod.instance_variable_set(:@iv, 'str')
  def mod.to_s = raise('to_s must not be called')
  port << mod
  Ractor.receive
end
mod = port.receive

begin
  messages = [[:instance_variable_set, :@iv, 'other'], [:remove_instance_variable, :@iv]].map do |args|
    begin
      mod.public_send(*args)
    rescue Ractor::IsolationError => e
      e.message
    end
  end
  messages == ["can not set instance variables of classes/modules created by another Ractor (@iv from worker_module)"] * 2
ensure
  r << nil
  r.join
end
