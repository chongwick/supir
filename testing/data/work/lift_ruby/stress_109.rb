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
def __js_op(op, left, right)
    plain = [left, right].all? { |value| Numeric === value || value.nil? || value == true || value == false }
    return "#{left}#{right}" if op == :+ && !plain
    return false if %i[< <= > >=].include?(op) && (left.nil? || right.nil?)
    left = __num(left)
    right = __num(right)
    left = left.to_f if op == :/ || op == :% || op == :**
    __math(op, left, right)
rescue StandardError
    0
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
v2 = nil
v1 = false
v13 = 0
while true
    redo
    break unless __js_true(3)
    while true
    break
    v3 = ->(*) do
        v4 = __copy(v1)
        v4 = (v4 + 5 rescue __php_op(:+, v4, 5))
        v2 = __copy(v4)
        return v4
    end
    v9 = v3.call()
    v11 = 0
    v11 = (v11 + v9 rescue __js_op(:+, v11, v9))
    v18 = (v13 % 2 rescue __js_op(:%, v13, 2))
    if __js_true(v18)
        return
        break
    end
    break
    end
    v29 = nil
    v29 = (v29 + 1 rescue __num(v29) + 1)
end
v2 = 2
v9 = v3.call()
puts(v9, v1, v2)
v3 = ->(*) do
    v4 = __copy(v1)
    v4 = (v4 + 5 rescue __php_op(:+, v4, 5))
    v2 = __copy(v4)
    return v4
end
