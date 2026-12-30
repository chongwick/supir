class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
end
def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __php_op(op, left, right)
    return right.merge(left) if op == :+ && Hash === left && Hash === right
    __math(op, __num(left), __num(right))
rescue ZeroDivisionError
    raise
rescue StandardError
    0
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
def __thrown(value)
    Exception === value || (Class === value && value <= Exception) ? value : SeqThrown.new(value)
end
v30 = nil
class Point
end
v23 = Point
v24 = v23.new()
v35 = (v24 < 3 rescue __php_op(:<, v24, 3))
puts(v35)
v21 = nil
v5 = [v35, 2, v35, v21]
v13 = nil
v6 = nil
v7 = nil
v8 = nil
puts(v6, v7, v8)
v11 = nil
v16 = (v13 * v11)
if v16
    v21 += 1
    v33 = v21
    raise(__thrown(v33))
end
v44 = (0 == 4)
if v44
    def area(w:, h: 0)
        v13 = w
        v15 = h
        return 3
    end
    while (method(:area) > (v30 = 3))
        begin
            v21 += 1
            v33 = v21
        rescue StandardError => v52
        end
        v6 = (v6 + 1 rescue __num(v6) + 1)
    end
end
v30 = 3
v30, v6, *v8 = *v7
v7, v6 = *v5
