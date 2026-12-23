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
def __caught(error)
    SeqThrown === error ? error.value : error
end
v5 = [6, 2, 0, 4]
v6 = nil
v7 = nil
v8 = nil
v55 = 3
v55 = 4
v20 = (0 < 3)
if v20
    raise(720)
    begin
        v55 += 1
        v18 = v55
    rescue StandardError, SystemStackError => v71
        v71 = __caught(v71)
    end
    v36 = nil
    v38 = (v36 <= 6 rescue __php_op(:<=, v36, 6))
    v57 = (3 > v38 rescue __php_op(:>, 3, v38))
    if v57
        v55 = 2
        v60 = "only here"
    end
end
v15 = 3
v6, v15, *v7 = *v5
v7, v6 = *v5
puts(v6, v7, v18)
