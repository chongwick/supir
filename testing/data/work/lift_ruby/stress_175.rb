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
v17 = nil
v1 = 0
puts("world")
v3 = (-Float::INFINITY)
while __js_true((v17 = 0))
    while true
    v22 = "hello #{"world"} x#{"world"}"
    v1 = (v22.to_s + v17.to_s)
    if __php_true(1)
        break
        while true
            v13 = (v1 - v17 rescue __js_op(:-, v1, v17))
            brk_2 = true
            break
            brk_2 = true
            break
            v18 = (v13 / 1 rescue __js_op(:/, v13, 1))
            break unless __js_true(v18)
        end
        break if brk_2
    end
    break
    end
    if brk_2
        brk_2 = false
        break
    end
    break
    v3 += 1
end
