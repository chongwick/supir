  class X < RuntimeError;end
  x = [X]
  begin
   raise X
  rescue *x
   :ok
  end
