    File.open(__FILE__) do |f|
      assert_raise(TypeError) do
        f.readline Object.new
      end
    end

    File.open(__FILE__) do |f|
      assert_raise(TypeError) do
        f.readline 1, 2
      end
    end
