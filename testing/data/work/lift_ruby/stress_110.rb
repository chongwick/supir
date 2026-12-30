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
v1 = 12
v2 = 5
v79 = v1.to_s
puts(v79)
v80 = nil
puts(v80)
v5 = (v1 - v2 rescue __php_op(:-, v1, v2))
puts(v5)
v7 = (v1 * v2 rescue __php_op(:*, v1, v2))
puts(v7)
v9 = (v1 <= v2)
puts(v9)
v10 = nil
v11 = (v1 % v2 rescue __php_op(:%, v1, v2))
puts(v11)
v89 = 0
while true
    v91 = (v89 < 20 rescue __js_op(:<, v89, 20))
    break unless v91
    while true
    v29 = (v1 > v2 rescue __php_op(:>, v1, v2))
    puts(v29)
    v30 = nil
    v87 = 0
    v87 = (v87 + v30)
    v39 = (!!__php_true(v1) ^ !!__php_true(v2))
    v94 = (v89 % v39 rescue __php_op(:%, v89, v39))
    if __js_true(v94)
        break
    end
    break
    end
    v45 = (v1 ^ v10 rescue __php_op(:^, v1, v10))
    puts(v45)
    v46 = nil
    v46 = (v46 + 1 rescue __num(v46) + 1)
    next
end
v57 = (~v1 rescue ~__to_i(v1))
v13 = (__php_true(v57) || __php_true(v2))
puts(v13)
v15 = (v1 == v2)
puts(v15)
v16 = nil
v17 = (v1 == v2)
puts(v17)
puts(v2)
v20 = nil
v21 = (v1.eql?(v2))
puts(v21)
v22 = nil
v41 = (v1 & v2 rescue __php_op(:&, v1, v2))
puts(v41)
v32 = nil
v35 = (v1 >> v2 rescue __php_op(:>>, v1, v2))
v43 = (v1 | v35 rescue __php_op(:|, v1, v35))
v23 = (!v32.eql?(v43))
puts(v23)
v25 = (v35 < v2 rescue __php_op(:<, v35, v2))
puts(v25)
v91 = (v89 < 20 rescue __js_op(:<, v89, 20))
v27 = (v1 <= v91 rescue __php_op(:<=, v1, v91))
puts(v27)
v29 = (v1 > v2 rescue __php_op(:>, v1, v2))
puts(v29)
v30 = nil
v33 = (v1 ** v2 rescue __php_op(:**, v1, v2))
puts(v33)
puts(v35)
v37 = (__php_true(v1) || __php_true(v2))
puts(v37)
puts(v22)
puts(v41)
puts(v43)
v45 = (v1 ^ v10 rescue __php_op(:^, v1, v10))
puts(v45)
v46 = nil
v51 = (v1 <= v2 rescue __php_op(:<=, v1, v2))
v47 = (v51 << v2 rescue __php_op(:<<, v51, v2))
puts(v47)
puts(v32)
puts(v51)
v52 = nil
puts(v17)
puts(v52)
puts(v57)
v59 = (-v1 rescue -__num(v1))
puts(v59)
v61 = (+v1 rescue __num(v1))
puts(v61)
v1 = (v1 + 1 rescue __num(v1) + 1)
v63 = v1
puts(v63)
v33 = (v33 - 1 rescue __num(v33) - 1)
v65 = v33
puts(v65)
v67 = v1
v1 = (v1 + 1 rescue __num(v1) + 1)
puts(v67)
v1 = (v1 + 1 rescue __num(v1) + 1)
v69 = v1
puts(v69)
v73 = (__php_true(v1) ? "yes" : "no")
puts(v73)
v75 = __to_i(v1)
puts(v75)
puts(v57)
v81 = (!!__php_true(v1))
puts(v81)
puts(v16)
puts(v20)
