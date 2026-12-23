def __copy(value)
    Array === value || Hash === value ? value.dup : value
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
v17 = (-9223372036854775808)
puts(v17, (-7), 9223372036854775807, 1.5, (-0.0), Float::INFINITY, Float::NAN, false, "caf\u{e9} \u{2603}", "\x00\xFF".b, true, 5, nil)
v14 = nil
v42 = v14
v28 = __copy(v42)
puts(v28)
while true
    v50 = [1, 2, 3]
    v51 = v50.shift()
    v54 = v51
    if v54
        v54 = (v51 < 3)
    end
    break unless v54
    puts(v51)
end
v18 = (-9223372036854775808)
v19 = Float::MAX
v20 = Float::EPSILON
v21 = (-Float::INFINITY)
v22 = ""
if v42
    v38 = [1, 2, 3]
    v39 = v38.shift()
    v42 = (v39 <=> 3)
    while true
        v27 = ->() do
            v28 = __copy(v42)
            v28 = (v28 + 5 rescue __php_op(:+, v28, 5))
            v26 = __copy(v28)
            return v28
        end
        v42 = v14
        break unless v42
        puts(v39)
    end
end
v23 = ("A" * 65536)
v24 = []
