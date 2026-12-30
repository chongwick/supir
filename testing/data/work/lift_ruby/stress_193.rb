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
v3 = nil
v1 = 1
v2 = 2
def gen_11(*)
    v13 = nil
    v15 = nil
    v18 = nil
end
v19 = gen_11()
v9 = v19.call()
v4 = v19
v3 = ->(*) do
    v4 = v19
    return
    v21 = nil
    puts(v21)
    v22 = nil
    v17 = [v22]
    v4 = (v3 + v17 rescue __php_op(:+, v3, v17))
    v2 = v4
    return 2
    return
end
puts(v9, v4, v3)
