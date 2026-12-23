  begin
    eval("class nil::Foo; end")
    :ng
  rescue Exception
    :ok
  end
