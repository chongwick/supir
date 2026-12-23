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
def __php_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __php_op(op, left, right)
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
v15 = nil
v1 = "b"
v31 = __copy(1)
puts(2)
v14 = nil
v36 = (v14.respond_to?(:call) ? v14.call() : nil)
sw_2 = case v31
when v36 then 0
when __php_try(:>, (v15 = 1), 0) then 1
else 2
end
while true
    if sw_2 <= 0
        break
        puts(v14)
    end
    if sw_2 <= 1
        return
        v20 = "only here"
        puts(v15, v20)
        v27 = nil
        puts(v27)
        v10 = nil
        break
    end
    if sw_2 <= 2
        v15 = 3
    end
    break
end
