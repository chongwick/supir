begin
    ClassSpecsNumber = 123
    module ClassSpecsNested
      Number = 123
    end

    -> {
      class ClassSpecsNested::Number::MyClass
      end
    }.should.raise(TypeError, "123 is not a class/module")

    -> {
      class ClassSpecsNumber::MyClass
      end
    }.should.raise(TypeError, "123 is not a class/module")
  ensure
    Object.send(:remove_const, :ClassSpecsNumber)
    Object.send(:remove_const, :ClassSpecsNested)
end
