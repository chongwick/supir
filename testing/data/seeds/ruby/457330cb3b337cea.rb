    string = "Hello World"
    IO::Buffer.for(string) do |buffer|
      # Cannot map the string again as it's already locked by the buffer
      assert_raise RuntimeError do
        IO::Buffer.for(string) {}
      end

      # The failed attempt must not release the lock held by the outer buffer
      assert_raise RuntimeError do
        string[0] = "h"
      end
    end

    string[0] = "h"
    assert_equal "hello World", string
