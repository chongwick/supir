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
v13 = nil
v12 = nil
v58 = nil
def fact_57(v59 = 5, *)
    v62 = nil
    v61 = (6 <= 1)
    if v61
        v62 = 1
        v44 = 1
        v46 = (v44 == (-5))
        if v46
            v44 = 2
            v49 = "only here"
        end
    else
        v67 = (v59 - 1 rescue __php_op(:-, v59, 1))
        v68 = fact_57(v67)
        v62 = (v59 * v68 rescue __js_op(:*, v59, v68))
        v35 = proc do |v36|
            v20 = (v62 == "builtin")
            v43 = 4.each(&v20)
            v1 = 0
            v1 = (v1 + v43 rescue __js_op(:+, v1, v43))
            v7 = v1
            v38 = (v36 == v7)
            if v38
                next 0
            end
            v31 = (v67 + v36 rescue __php_op(:+, v67, v36))
        end
    end
    return v62
end
v1 = 0
v10 = 0
while true
    v15 = 0
    if __js_true(v15)
        next
    end
    v25 = (6 > (-9223372036854775808))
    break unless v25
    v10 += 1
    while true
        v44 = 4
        v18 = (v15 < 4 rescue __js_op(:<, v15, 4))
        break unless v18
        if v25
            brk_11 = true
            break
        end
        v49 = "only here"
        puts(v44, v49)
        v56 = nil
        v56 = (v56 - 1 rescue __num(v56) - 1)
    end
    if brk_11
        brk_11 = false
        break
    end
    v59 = nil
    v67 = (v59 - 1 rescue __php_op(:-, v59, 1))
    v72 = fact_57(v67)
    puts(v10, v72)
    v30 = nil
    v30 = (v30 + 1 rescue __num(v30) + 1)
end
v67 = (v59 - 1 rescue __php_op(:-, v59, 1))
v72 = fact_57(v67)
puts(v10, v72)
v30 = nil
v2 = 0
while (v13 = __js_try(:>=, (v58 = 5), (v12 = 6)))
    v62 = 1
    v20 = (v62 == "builtin")
    v43 = 4.each(&v20)
    v1 = (v1 + v43 rescue __js_op(:+, v1, v43))
    v7 = v1
    v20 = (v20 + 1 rescue __num(v20) + 1)
end
puts(v13, v2)
