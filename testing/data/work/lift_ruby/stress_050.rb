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
def f_9(*)
    v8 = nil
    v15 = f_9()
    v13 = (v15.respond_to?(:call) ? v15.call() : nil)
    return v13
end
v2 = 0
while (v2 < 6 rescue __php_op(:<, v2, 6))
    while true
        v45 = (4 - nil rescue __js_op(:-, 4, nil))
        if __python_true(1)
            v10 = ->(*) do
                v8 = 0
                return v8
            end
            break
        end
        v15 = f_9()
        v13 = (v15.respond_to?(:call) ? v15.call() : nil)
        break unless __js_true(v13)
    end
    puts(v2)
    while __python_true([10, (-9223372036854775808), v45][1])
        v22 = 2
        v22 = (v22 + 1 rescue __num(v22) + 1)
    end
    v2 = (v2 + 2 rescue __php_op(:+, v2, 2))
end
