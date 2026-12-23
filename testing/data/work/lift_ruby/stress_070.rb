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
def fact_8(*, &v10)
    v13 = nil
    v32 = [3, "", 2]
    v58 = (v32 = nil)
    v6 = (3 > "" rescue __js_op(:>, 3, ""))
    v13 = (v58 != v6)
    return v13
end
while true
    while true
    v1 = 5
    v1 = (v1 - 3 rescue __php_op(:-, v1, 3))
    begin
        v59 = 0
        v59 += 1
        v65 = v59
        return
    rescue StandardError => v73
        return
        retry
        v76 = (0 == v65)
        if v76
            redo
        end
    end
    v32 = [3, "", 2]
    if __js_true(v32)
        v13 = 9223372036854775807
    end
    break
    end
    v37 = { "a" => method(:fact_8), "" => 2 }
    v67 = (0 < v37)
    if v67
        raise(1)
    end
    v6 = (3 > "" rescue __js_op(:>, 3, ""))
    break unless v6
end
v1 = 5
puts(v1)
while v1
    v60 = 0
    v60 -= 1
end
