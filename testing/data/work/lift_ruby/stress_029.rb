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
v1 = (-0.0)
v3 = 0
while true
    while __js_true(v3)
        v22 = 0
        v26 = v22
        v22 = (v22 + 1 rescue __num(v22) + 1)
        v27 = 0
        v22 = (v22 + 1 rescue __num(v22) + 1)
    end
    if __js_true(v1)
        while true
            while __js_true((v22 = 0))
                v32 = (v27 == 2)
                if v32
                    nxt_15 = true
                    break
                    redo
                end
                v27 = (v27 + 1 rescue __num(v27) + 1)
            end
            if nxt_15
                nxt_15 = false
                next
            end
            break unless __js_true(v1)
            v13 = 0
            v13 = (v13 + 0 rescue __js_op(:+, v13, 0))
            v26 = (v26 + 1 rescue __num(v26) + 1)
            v20 = v26
            v19 = v20
        end
        break
    end
    break unless __js_true(4)
    while true
    v5 = (v3 < v13 rescue __php_op(:<, v3, v13))
    if v5
        break
        break
    end
    v8 = (v3.to_s + 2.to_s)
    v1 = (v13 / v8 rescue __js_op(:/, v13, v8))
    break
    end
    puts(v1)
    v12 = nil
    v37 = (10 > v12 rescue __js_op(:>, 10, v12))
    v37 = (v37 + 1 rescue __num(v37) + 1)
end
puts(v1)
v12 = nil
