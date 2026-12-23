begin
    ClassSpecsNumber = 123
    -> {
      class ClassSpecsNumber; end
    }.should.raise(TypeError, <<~MSG.strip)
      ClassSpecsNumber is not a class
      #{__FILE__}:#{__LINE__ - 5}: previous definition of ClassSpecsNumber was here
    MSG
  ensure
    Object.send(:remove_const, :ClassSpecsNumber)
end
