  class Foo
    def call_it(&block)
      p = Proc.new(&block)
      p.call
    end
  end

  def give_it
    proc { :ok }
  end

  f = Foo.new
  a_proc = give_it
  f.call_it(&give_it())
