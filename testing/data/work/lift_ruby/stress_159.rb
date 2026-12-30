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
def gen_35(*)
    v37 = nil
    v39 = nil
    v42 = nil
end
v1 = 0
puts(v1)
v3 = 0
while true
    next
    redo
    v22 = 4
    puts(v22, 2)
    v34 = nil
    v43 = gen_35()
    v5 = (v34 < v43 rescue __js_op(:<, v34, v43))
    break unless v5
    while true
    v45 = nil
    if __js_true(v45)
        break
    end
    brk_2 = true
    break
    v1 = (v1 + v3 rescue __js_op(:+, v1, v3))
    break
    end
    if brk_2
        brk_2 = false
        break
    end
    v22 = 4
    v29 = (-5)
    v29 = (v29 + 1 rescue __num(v29) + 1)
end
