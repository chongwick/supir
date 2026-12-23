  class A; attr_reader :iv; def initialize(...) = @iv = "ok"; end
  A.new("foo", bar: []).iv
