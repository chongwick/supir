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
v66 = nil
v4 = [10, 20, 30]
v65 = 2
v9 = [(-9223372036854775808), 2, v65, 3]
return
v10 = 0
v26 = [4]
puts(v26)
v23 = [v4, 40]
puts(v23)
while true
    break
    break unless __js_true(2)
    break
    v10 = (v10 + 1 rescue __num(v10) + 1)
    return
end
v20 = v4[1]
puts(v10, v20, v65)
v73 = nil
puts(v73)
v43 = (0 == 2)
if v43
    v66 = ->(*) do
        v67 = __copy(1)
        v66 = nil
        v67 = __php_try(:^, v66, Float::NAN)
        v65 = 2
        return v67
    end
    v72 = v66.call()
    v15 = (v72 == 2)
    if v15
    end
end
puts(v9, v10)
