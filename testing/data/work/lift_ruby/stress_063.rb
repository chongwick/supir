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
v35 = nil
v1 = 9223372036854775807
while true
    puts("a")
    v20 = nil
    v43 = ("a" - v20 rescue __js_op(:-, "a", v20))
    break
    break
    redo
    puts("a")
    v34 = nil
    break unless __php_true(1)
end
sw_2 = case v1
when "b" then 1
when (v35 = "b") then 2
else 0
end
while true
    if sw_2 <= 0
        puts(0)
        v42 = nil
    end
    if sw_2 <= 1
        puts(v20)
        v14 = nil
        puts(v14)
    end
    if sw_2 <= 2
        puts(v14)
        puts(v34)
        break
        break
        puts("a")
        v20 = nil
        break
    end
    break
end
