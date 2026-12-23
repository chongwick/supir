  define_method(:bmethod) do
    self
  end

  Ractor.new do
    errors = 0
    1000.times do
      p = method(:bmethod).to_proc
      begin
        p.call
      rescue RuntimeError
        errors += 1
      end
    end
    errors
  end.value
