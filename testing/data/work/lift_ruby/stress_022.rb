def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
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
v1 = 0
begin
    return
    v15 = 0
    v15 = (v15 + 1 rescue __num(v15) + 1)
rescue StandardError => v78
end
v2 = nil
v2 = ->(v4 = nil, *) do
    v39 = nil
    v41 = (v39 <= 1 rescue __php_op(:<=, v39, 1))
    if v41
        return
        v42 = 1
        v23 = (0 < 3)
        if v23
            v26 = StandardError.new("again")
            raise(v26)
        end
    end
    v1 = (v1 % v4 rescue __php_op(:%, v1, v4))
    v9 = (v2.respond_to?(:call) ? v2.call(v4) : nil)
    if __js_true(v9)
    end
    return v1
end
v12 = v2.call(2)
puts(v12)
v39 = nil
v47 = (v39 - 1 rescue __php_op(:-, v39, 1))
v32 = (!0.eql?(v47))
if v32
end
puts(v1)
