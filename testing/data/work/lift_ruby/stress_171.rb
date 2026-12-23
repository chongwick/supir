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
def __ushr(left, right)
    (__to_i(left) & 0xffffffff) >> (__to_i(right) & 31)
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
def __to_f(value)
    case value
    when true then 1.0
    else value.respond_to?(:to_f) ? value.to_f : 0.0
    end
end
def __to_object(value)
    case value
    when nil then {}
    when Hash then value
    when Array then value.each_with_index.to_h { |item, index| [index, item] }
    when Integer, Float, String, true, false then { "scalar" => value }
    else value
    end
end
v1 = 12
v95 = ("" < 3 rescue __js_op(:<, "", 3))
if v95
    v2 = 5
    v13 = (v1 ** v2 rescue __php_op(:**, v1, v2))
    v104 = ("" == v13)
    if v104
        while true
            v15 = (v1.to_s + v2.to_s)
            puts(v15)
            v16 = nil
            puts(v16)
            v80 = nil
            v41 = (v1 & v80 rescue __php_op(:&, v1, v80))
            v91 = (0 == v41)
            break unless v91
            v88 = 0
            v88 += 1
            next
        end
    end
    v98 = StandardError.new("again")
    raise(v98)
end
v2 = 5
v53 = (v1.nil? ? v2 : v1)
puts(v53)
v54 = nil
v3 = (v1 + v54 rescue __php_op(:+, v1, v54))
puts(v3)
v5 = (v1 - v2 rescue __js_op(:-, v1, v2))
puts(v5)
v7 = (v1 * v2 rescue __php_op(:*, v1, v2))
puts(v7)
v9 = (v1 / v2 rescue __php_op(:/, v1, v2))
puts(v9)
return
v11 = (v1 % v2 rescue __php_op(:%, v1, v2))
puts(v11)
v13 = (v1 ** v2 rescue __php_op(:**, v1, v2))
puts(v13)
v15 = (v1.to_s + v2.to_s)
puts(v15)
v16 = nil
v17 = (Float::INFINITY == v2)
puts(v17)
v19 = (v1 != v2)
puts(v19)
v27 = (v7 <= v2 rescue __php_op(:<=, v7, v2))
puts(v27)
v23 = (!!__js_true(v1) ^ !!__js_true(v2))
puts(v23)
v25 = (v1 < v2 rescue __php_op(:<, v1, v2))
puts(v25)
v26 = nil
puts(v27)
v45 = (v26 ^ v2 rescue __php_op(:^, v26, v2))
puts(v45)
v31 = (v1 ** v2 rescue __php_op(:**, v1, v2))
puts(v31)
v33 = (__php_true(v1) && __php_true(v2))
puts(v33)
puts(v3)
v37 = (__php_true(v1) || __php_true(v2))
puts(v37)
v39 = (!!__php_true(v1) ^ !!__php_true(v2))
puts(v39)
v41 = (v1 & v80 rescue __php_op(:&, v1, v80))
puts(v41)
v42 = nil
begin
    v87 = ""
    v87 += 1
rescue StandardError => v116
end
v43 = (v1 | v2 rescue __php_op(:|, v1, v2))
puts(v43)
puts(v45)
v47 = (v1 << v15 rescue __php_op(:<<, v1, v15))
puts(v47)
v49 = (v1 >> v2 rescue __php_op(:>>, v1, v2))
puts(v49)
v51 = __ushr(v1, v2)
puts(v51)
v55 = (!__php_true(v1))
puts(v55)
v57 = (~v1 rescue ~__to_i(v1))
puts(v57)
v59 = (-v1 rescue -__num(v1))
puts(v59)
v61 = (+v1 rescue __num(v1))
puts(v61)
v1 = (v1 + 1 rescue __num(v1) + 1)
v63 = v1
puts(v63)
v1 = (v1 - 1 rescue __num(v1) - 1)
v65 = v1
puts(v65)
v67 = v42
v42 = (v42 + 1 rescue __num(v42) + 1)
puts(v67)
v1 = (v1 - 1 rescue __num(v1) - 1)
v69 = v1
puts(v69)
puts(4)
v84 = nil
puts(v84)
v75 = __to_i(v1)
puts(v75)
v77 = __to_f(v1)
puts(v77)
puts(v16)
v80 = nil
v81 = (!!__php_true(v1))
puts(v81)
v85 = __to_object(v1)
puts(v85)
