begin
  # Each Ractor creates its own class (it can only define bmethods on classes
  # it owns) and returns it after defining the bmethod.
  # This would be better to run in parallel, but there's a bug with lambda
  # creation and YJIT causing crashes in dev mode
  ractors = 1000.times.map do
    Ractor.new do
      klass = Class.new
      Ractor.receive
      klass.define_method(:foo) {}
      klass
    end
  end

  CLASSES = ractors.map do |ractor|
    ractor << nil
    ractor.value
  end.freeze

  ractors.clear
  GC.start

  any = 1000.times.map do
    Ractor.new do
      CLASSES.any? do |klass|
        begin
          klass.new.foo
          true
        rescue RuntimeError
          false
        end
      end
    end
  end.map(&:value).none? && :ok
rescue ThreadError => e
  # ignore limited memory machine
  if /can\'t create Thread/ =~ e.message
    :ok
  else
    raise
  end
end
