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
def __js_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __js_op(op, left, right)
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
v12 = nil
v10 = nil
while __php_true((v10 = __js_try(:-, v10, (v10 = 5))))
    begin
        v10 = (v10 - v10 rescue __js_op(:-, v10, v10))
    end while __js_true((v12 = 1))
    puts(v10)
    v16 = nil
    v1 = (v16 + v12 rescue __js_op(:+, v16, v12))
    v7 = v1
    v8 = v7
    v7 += 1
end
v1 = 0
v2 = 0
v5 = (v8 == 10)
v15 = (1 > v5 rescue __js_op(:>, 1, v5))
puts(v10)
v16 = nil
puts(v15, v16)
