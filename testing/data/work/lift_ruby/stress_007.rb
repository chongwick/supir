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
v1 = 1
v3 = ->(*) do
    v4 = __copy(v1)
    v4 = (v2 + 5 rescue __php_op(:+, v2, 5))
    v11 = (v1 + v4 rescue __js_op(:+, v1, v4))
    v15 = (v11 < 10 rescue __js_op(:<, v11, 10))
    v2 = __copy(v15)
    while true
        return
        break unless v15
        v11 = (v1 + v4 rescue __js_op(:+, v1, v4))
        v17 = v2
        v11 = (v11 - 1 rescue __num(v11) - 1)
    end
    return 0
end
v2 = 2
puts(v3, v1, v3)
