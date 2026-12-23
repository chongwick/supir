  a = 42
  pr1 = nil.instance_exec do
    Proc.new do
      [eval("a"), binding.local_variable_get(:a)]
    end
  end

  r = [pr1.call, pr1.binding.class]

  pr2 = Ractor.make_shareable(pr1)
  r << pr1.equal?(pr2)

  begin
    pr1.call
  rescue SyntaxError
    r << SyntaxError
  end

  begin
    r << pr1.binding
  rescue ArgumentError
    r << $!.message
  end

  r
