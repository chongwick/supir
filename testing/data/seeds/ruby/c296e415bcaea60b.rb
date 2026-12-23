    code = "def self.attribute; C; end"

    a = Class.new do
      self::C = "A"
    end

    b = Class.new do
      self::C = "B"
    end

    a.module_eval(code)
    b.module_eval(code)

    a.attribute.should == "A"
    b.attribute.should == "B"
