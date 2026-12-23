begin
    module ClassSpecsModule; end
    -> {
      class ClassSpecsModule; end
    }.should.raise(TypeError, <<~MSG.strip)
      ClassSpecsModule is not a class
      #{__FILE__}:#{__LINE__ - 5}: previous definition of ClassSpecsModule was here
    MSG
  ensure
    Object.send(:remove_const, :ClassSpecsModule)
end
