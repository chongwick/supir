begin
    class Klass; end
    -> do
      module Klass; end
    end.should.raise(TypeError, <<~MSG.strip)
      Klass is not a module
      #{__FILE__}:#{__LINE__ - 5}: previous definition of Klass was here
    MSG
  ensure
    Object.send(:remove_const, :Klass)
end
