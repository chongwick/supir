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
v2 = 5
while true
    next
    v104 = (0 != 4)
    break unless v104
    v111 = (0 > 3)
    if v111
        break
    end
    v106 = (0 == 2)
    if v106
        redo
        next
        puts("done")
        v143 = nil
    else
        break
    end
    v5 = (v1 - v2 rescue __php_op(:-, v1, v2))
    v5 += 1
end
v3 = (v1 + v2 rescue __php_op(:+, v1, v2))
puts(v3)
v5 = (v1 - v2 rescue __php_op(:-, v1, v2))
puts(v5)
v19 = (v1 != v2)
puts(v19)
v20 = nil
v7 = (v1 * v20 rescue __php_op(:*, v1, v20))
puts(v7)
v9 = (v1 / v2 rescue __php_op(:/, v1, v2))
puts(v9)
v11 = (v1 % v2 rescue __php_op(:%, v1, v2))
puts(v11)
v13 = (__php_true(v1) || __php_true(v2))
puts(v13)
v15 = (v1.to_s + v2.to_s)
puts(v15)
v17 = (v1 == v2)
puts(v17)
v21 = (v1.eql?(v2))
puts(v21)
v23 = (!v1.eql?(v2))
puts(v23)
puts(v143)
v27 = (v1 <= v2 rescue __php_op(:<=, v1, v2))
puts(v27)
v29 = (v1 > v2 rescue __php_op(:>, v1, v2))
puts(v29)
v31 = (v1 >= v2 rescue __php_op(:>=, v1, v2))
puts(v31)
v33 = (v29 <=> v2)
puts(v33)
v35 = (__php_true(v1) && __php_true(v2))
puts(v35)
v37 = (__php_true(v1) || __php_true(v2))
puts(v37)
v39 = (!!__php_true(v1) ^ !!__php_true(v2))
puts(v39)
v41 = (v1 & v2 rescue __php_op(:&, v1, v2))
puts(v41)
v43 = (v1 + v2 rescue __php_op(:+, v1, v2))
puts(v43)
v45 = (v1 ^ v2 rescue __php_op(:^, v1, v2))
puts(v45)
v47 = (v1 >= v2 rescue __php_op(:>=, v1, v2))
puts(v47)
v49 = (v1 >> v2 rescue __php_op(:>>, v1, v2))
puts(v49)
v51 = __ushr(v1, v2)
puts(v51)
v53 = (v1.nil? ? v2 : v1)
puts(v53)
v55 = (!__php_true(v1))
puts(v55)
v57 = (~v1 rescue ~__to_i(v1))
puts(v57)
v59 = (-v1 rescue -__num(v1))
puts(v59)
v61 = (+v1 rescue __num(v1))
puts(v61)
v63 = v1
v1 = (v1 + 1 rescue __num(v1) + 1)
puts(v63)
v1 = (v1 - 1 rescue __num(v1) - 1)
v65 = v1
puts(v65)
v67 = v1
v1 = (v1 + 1 rescue __num(v1) + 1)
puts(v67)
v69 = v1
v1 = (v1 - 1 rescue __num(v1) - 1)
puts(v69)
v73 = (__php_true(v1) ? "yes" : "no")
puts(v73)
v75 = __to_i(v1)
puts(v75)
v77 = __to_f(v1)
puts(v77)
v79 = v7.to_s
puts(v79)
v81 = (!!__php_true(v1))
puts(v81)
v83 = Array(v1)
puts(v83)
v85 = __to_object(v1)
puts(v85)
