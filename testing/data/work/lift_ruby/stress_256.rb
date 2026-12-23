def __copy(value)
    Array === value || Hash === value ? value.dup : value
end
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
def fact_21(v23 = 6, *)
    v25 = nil
    v24 = (v23 <= 6 rescue __php_op(:<=, v23, 6))
    if v24
        v25 = 1
    else
        v1 = 1
        v4 = v1
        v31 = fact_21(v4)
        v25 = (1.eql?(v31))
    end
    v12 = __copy(true)
    return v12
end
v1 = 1
v2 = 2
v12 = 2
puts(v12, 5, v2)
if __js_true(6)
    v42 = Float::MAX
    v44 = nil
    v49 = (v42.respond_to?(:call) ? v42.call(v44) : nil)
end
v13 = ->(*) do
    v14 = __copy(method(:fact_21))
    v14 = (v14 / 5 rescue __php_op(:/, v14, 5))
    v12 = __copy(true)
    return 5
    return
end
v3 = ->(*) do
    return
    v4 = v1
    v41 = 0
    v4 = (v4 + v41 rescue __php_op(:+, v4, v41))
    v2 = __copy(v4)
    return "builtin"
end
