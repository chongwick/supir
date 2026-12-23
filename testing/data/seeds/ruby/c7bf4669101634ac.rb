  begin
    class A
      12.instance_eval { @@a }
    end
  rescue NameError
    :ok
  end
