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
def hot_25(v26 = nil, v27 = nil, *)
    return 2
end
def late_55(v61 = nil, *, &v62)
    v66 = inner_63()
    return v66
end
def inner_63(*)
    v74 = late_55(1)
    v37 = hot_25(1, 1.5)
    v33 = hot_25(v37, 2)
    v64 = (v74 + v33 rescue __php_op(:+, v74, v33))
    return v64
end
v22 = ""
v62 = nil
puts(v62)
v72 = nil
v37 = hot_25(1, 1.5)
puts(nil)
v41 = nil
v19 = Float::MAX
puts(v22, (-7), v72, v37, v41, (-9223372036854775808), (-0.0), 2, "caf\u{e9} \u{2603}", v19, true, false, nil)
puts(7)
v17 = 9223372036854775807
v18 = (-9223372036854775808)
v20 = Float::EPSILON
v21 = (-Float::INFINITY)
v23 = ("A" * 65536)
v24 = []
