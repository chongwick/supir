class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
end
def __clone(value)
    value.dup
rescue StandardError
    value
end
def __caught(error)
    SeqThrown === error ? error.value : error
end
def area(v49, h: nil)
    v51 = h
    v6 = nil
    return v6
end
class Point
end
v59 = Point
v30 = (v59 / 3)
v56 = area(4, h: v30)
puts(v56)
v21 = nil
v60 = v59.new()
v61 = __clone(v60)
v5 = [2, v21, 3, v61]
v6 = nil
v7 = nil
v8 = nil
puts("none")
begin
    v12 = "b"
    v12 += 1
    if 3
        v34 = (3 < 3)
        v37 = StandardError.new(v34)
        raise(v37)
    end
rescue StandardError, SystemStackError => v64
    v64 = __caught(v64)
end
v6, v7, *v8 = *v5
v61, v6 = *v5
puts(0, 4, 3)
