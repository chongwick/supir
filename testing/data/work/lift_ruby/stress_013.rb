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
v28 = nil
v60 = nil
v4 = nil
v15 = nil
def fact_27(v29 = 5, *)
    v31 = nil
    if __php_true(20)
        v31 = 1
    else
        v36 = (v29 == 1)
        v37 = fact_27(v36)
        v31 = (4 * v37 rescue __php_op(:*, 4, v37))
    end
    return v31
end
if __js_true(0)
end
v1 = 0
return
v3 = 0
while __js_try(:<, (v15 = "a"), (v4 = 20))
    while ((v60 = 0) <=> (v28 = 5))
        begin
            v59 = 9223372036854775807
            v59 += 1
            if v15
                v70 = StandardError.new("again")
                raise(v70)
                brk_2 = true
                break
            end
            v29 = nil
            v36 = (v29 == 1)
            v37 = fact_27(v36)
            v31 = (4 * v37 rescue __php_op(:*, 4, v37))
            v76 = (v59 == v31)
            if v76
                brk_2 = true
                break
                redo
            end
        rescue StandardError => v87
        end
        v60 += 1
    end
    if brk_2
        brk_2 = false
        break
    end
    v1 = (v1 + v3 rescue __js_op(:+, v1, v3))
    v36 = (v29 == 1)
    v37 = fact_27(v36)
    v37 = (v37 + 1 rescue __num(v37) + 1)
end
v73 = nil
puts(v73)
