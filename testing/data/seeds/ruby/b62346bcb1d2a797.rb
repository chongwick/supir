    str = "2020-12-25 00:00:00" + "0" * 1_000_000
    obj = Object.new
    obj.define_singleton_method(:to_int) do
      str.clear
      9
    end
    assert_raise_with_message(ArgumentError, /can't parse/) {
      Time.new(str, precision: obj)
    }
