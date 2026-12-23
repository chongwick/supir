    %i[select reject drop_while take_while map flat_map tap_each].each do |method|
      assert_raise(ArgumentError){ [].lazy.send(method) }
    end
