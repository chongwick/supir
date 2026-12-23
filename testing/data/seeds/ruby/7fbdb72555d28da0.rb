  lambda do
    class A
      class B
        proc{return :ng}.call
      end
    end
  end.call
  :ok
