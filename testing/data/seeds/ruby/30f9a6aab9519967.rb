  class Big
    attr_reader :foo
    def initialize
      @foo = "ok"
    end
  end

  obj = Big.new
  100.times do |i|
    obj.instance_variable_set(:"@ivar_#{i}", i)
  end

  Big.new.foo
