  r = Ractor.new do
    begin
      Ractor.main.define_singleton_method(:zzz) { :sub }
      :not_raised
    rescue Ractor::IsolationError
      :raised
    end
  end
  raised = r.value
  Ractor.main.define_singleton_method(:zzz) { :main }
  (raised == :raised && Ractor.main.zzz == :main).to_s
