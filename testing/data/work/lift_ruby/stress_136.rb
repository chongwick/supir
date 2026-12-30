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
v17 = 9223372036854775807
v23 = ("A" * 65536)
v20 = Float::EPSILON
v19 = Float::MAX
puts(v17, 1, Float::NAN, Float::INFINITY, (-7), Float::NAN, v23, 0, v17, "\x00\xFF".b, v20, 0, v19)
v25 = (1.5 - 1)
puts(v25)
v18 = (-9223372036854775808)
return
v21 = (-Float::INFINITY)
while true
    while true
    break
    redo
    brk_26 = true
    break
    break
    end
    if brk_26
        brk_26 = false
        break
    end
    return
    v30 = (v17 > v20 rescue __php_op(:>, v17, v20))
    break unless v30
end
v22 = ""
v24 = []
