  class A; def initialize; @a = ["ok"]; end; def first(...); @a.first(...); end; end
  def call x; x.first; end
  def call1 x; x.first(1); end
  call(A.new)
  call1(A.new).first
