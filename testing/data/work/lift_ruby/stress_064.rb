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
v28 = nil
def late_48(v54 = nil, *v55)
    v59 = inner_56()
    return v59
end
def inner_56(*)
    return 10
end
v3 = 0
while true
    return
    v5 = (v3 < 20 rescue __js_op(:<, v3, 20))
    break unless v5
    while true
    v63 = [1, "none"]
    v67 = late_48(*v63)
    puts(v67)
    v68 = nil
    if __php_true(v68)
        break
        redo
    end
    case 10
        when (v28 = 10)
            puts("a")
    end
    v6 = v3
    v3 = (v3 - 1 rescue __num(v3) - 1)
    puts(v6)
    v31 = nil
    v1 = (v31 + v3 rescue __js_op(:+, v31, v3))
    break
    end
    puts(2)
    break
end
puts("b")
v1 = 0
puts(v1)
