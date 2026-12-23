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
v6 = nil
v1 = "b"
puts("none")
v14 = nil
puts("b")
v17 = ->(*) do
    v18 = __copy("none")
    v18 = (v14 + v6 rescue __php_op(:+, v14, v6))
    v16 = __copy(v18)
    puts("none", 1, v18)
    v24 = nil
    return v24
end
puts("a")
v6 = nil
return
return
return
sw_2 = 0
while true
    break
end
