def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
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
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
v23 = nil
v5 = nil
while true
    next
    v6 = 0
    v9 = (3 < v6 rescue __js_op(:<, 3, v6))
    v4 = (v9 < 5 rescue __js_op(:<, v9, 5))
    break unless v4
    v1 = 0
    v23 = ->(v25 = nil, *) do
        v16 = nil
        v22 = (6 + v16 rescue __js_op(:+, 6, v16))
        if __php_true(v5)
            v33 = v23.call(2)
            v30 = (v23.respond_to?(:call) ? v23.call(v33) : nil)
            return
        end
        return v23
    end
    v20 = v23
    v23 = (v23 + 1 rescue __num(v23) + 1)
    v16 = (v1 > v20 rescue __js_op(:>, v1, v20))
    if v16
        return
        break
    end
    v23 = (v23 - 1 rescue __num(v23) - 1)
    v5 = v23
    while __js_true((v23.respond_to?(:call) ? v23.call(v23.call(2)) : nil))
        v22 = (6 + v16 rescue __js_op(:+, 6, v16))
        v28 = (v22 < 5 rescue __js_op(:<, v22, 5))
        v11 = (v9 == v28)
        if v11
            nxt_2 = true
            break
        end
        v6 = (v6 + 1 rescue __num(v6) + 1)
    end
    if nxt_2
        nxt_2 = false
        next
    end
end
v1 = 0
puts(v1, v6)
v23 = ->(v25 = nil, *) do
    v16 = (v1 > v20 rescue __js_op(:>, v1, v20))
    v22 = (6 + v16 rescue __js_op(:+, 6, v16))
    if __php_true(v5)
        v33 = v23.call(2)
        v30 = (v23.respond_to?(:call) ? v23.call(v33) : nil)
        return
    end
    return v23
end
