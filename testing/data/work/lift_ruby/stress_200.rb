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
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
v13 = 0
v32 = v13
v13 = (v13 + 1 rescue __num(v13) + 1)
v16 = (v32 < 6 rescue __js_op(:<, v32, 6))
v4 = [v16, 2, 3]
v5 = nil
if v13
    v18 = 0
    v31 = v18
    v18 = (v18 + 1 rescue __num(v18) + 1)
    v8 = (v5 < v31 rescue __js_op(:<, v5, v31))
    while true
        v5 = v4.shift()
        v8 = v5
        break unless v8
        puts(v5)
        if __js_true(v8)
            next
        end
    end
    if __js_true(v8)
    end
end
return
