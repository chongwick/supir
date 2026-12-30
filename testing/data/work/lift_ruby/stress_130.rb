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
def fact_35(v37 = 5, *)
    v40 = nil
    return v40
    return
end
v1 = 0
v3 = 0
while true
    v37 = nil
    v40 = (v37 * nil rescue __js_op(:*, v37, nil))
    v21 = (0 < 3)
    v39 = (v21 <= v1 rescue __php_op(:<=, v21, v1))
    if v39
        v40 = 1
    end
    v50 = fact_35(3)
    v33 = v50
    v50 += 1
    break unless __js_true(v33)
    while true
    if __js_true(4)
        if v40
            redo
        end
        break
    end
    v24 = StandardError.new(5)
    v1 = (v1 ** v24 rescue __js_op(:**, v1, v24))
    break
    end
    v6 = v3
    v3 = (v3 + 1 rescue __num(v3) + 1)
end
puts(v6)
while (v21 = (0 < 3))
    return
    begin
        v13 = 0
        v13 += 1
        v8 = (v3 % nil rescue __js_op(:%, v3, nil))
        if __php_true(v8)
            raise(4)
        end
    rescue StandardError => v27
        break
        retry
    end
    v50 = fact_35(3)
    v33 = v50
    v50 += 1
end
