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
def __js_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __js_op(op, left, right)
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
v41 = nil
v45 = nil
v17 = nil
v1 = 5
begin
    v1 = __js_try(:-, 3, Float::EPSILON)
    v32 = (0 > 3)
    if v32
        break
        while __js_true(10)
            v43 = nil
            v38 = 0
            v38 = (v38 + v43)
            v8 = (v1 + v38 rescue __js_op(:+, v1, v38))
            v14 = v1
            v9 = 0
            v15 = v9
            v9 = (v9 + 1 rescue __num(v9) + 1)
        end
    end
end while __js_try(:>, v1, (v41 = (1..(v45 = (v43 == __php_try(:<, (v17 = 0), 6))))))
puts(v1)
