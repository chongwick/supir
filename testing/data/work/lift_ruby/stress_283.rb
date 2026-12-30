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
def fact_87(v89 = ("A" * 65536), *)
    v92 = nil
    return v92
end
def fact_108(v110 = 5, *)
    v113 = nil
    return v113
end
v1 = 12
v2 = 5
v5 = (v1 - v2 rescue __php_op(:-, v1, v2))
v3 = (v5 - v2 rescue __php_op(:-, v5, v2))
puts(v3)
puts(v5)
v7 = (v1 * v2 rescue __php_op(:*, v1, v2))
puts(v7)
v9 = (v1 / v2 rescue __php_op(:/, v1, v2))
puts(v9)
puts(9223372036854775807)
v13 = (v1 ** v2 rescue __php_op(:**, v1, v2))
puts(v13)
v15 = (v1 <=> v2)
puts(v15)
v17 = (v1 == v2)
puts(v17)
v92 = 1
puts(v92)
v21 = (v1 == v2)
puts(v21)
v1 = (v1 - 1 rescue __num(v1) - 1)
v65 = v1
puts(v65)
v66 = nil
v23 = (!v1.eql?(v66))
puts(v23)
v25 = (v1 < v2 rescue __php_op(:<, v1, v2))
puts(v25)
v27 = (v1 <= v2 rescue __php_op(:<=, v1, v2))
puts(v27)
v43 = (v1 | v2 rescue __php_op(:|, v1, v2))
v29 = (v1 > v43 rescue __php_op(:>, v1, v43))
puts(v29)
v31 = (v1 >= v2 rescue __php_op(:>=, v1, v2))
puts(v31)
v33 = (v1 >> v2 rescue __php_op(:>>, v1, v2))
puts(v33)
v85 = __to_object(v1)
puts(v85)
v86 = nil
v35 = (__php_true(v1) && __php_true(v86))
puts(v35)
v37 = (__php_true(v1) || __php_true(v2))
puts(v37)
v39 = (!!__php_true(v1) ^ !!__php_true(v2))
puts(v39)
v41 = (v1 & v2 rescue __php_op(:&, v1, v2))
puts(v41)
puts(v43)
v45 = (v1 ^ v2 rescue __php_op(:^, v1, v2))
puts(v45)
v89 = nil
v91 = (v89 <= 1 rescue __php_op(:<=, v89, 1))
if v91
    return
    v92 = 1
else
    v97 = (v89 - 1 rescue __php_op(:-, v89, 1))
    v98 = fact_87(v97)
    v92 = (v89 * v98 rescue __php_op(:*, v89, v98))
    v110 = nil
    v118 = (v110 - 1 rescue __php_op(:-, v110, 1))
    v119 = fact_108(v118)
    v113 = (v110 != v119)
    v61 = (-v1)
    if __php_true(v61)
        v113 = (-0.0)
    end
    return
end
v47 = (v1 << v2 rescue __php_op(:<<, v1, v2))
puts(v47)
v49 = __ushr(v1, v2)
puts(v49)
v51 = __ushr(v1, v2)
puts(v51)
v53 = (v1.nil? ? v2 : v1)
puts(v53)
v55 = (!__php_true(v1))
puts(v55)
v57 = (~v1)
puts(v57)
v59 = (-v1 rescue -__num(v1))
puts(v59)
v61 = (-v1)
puts(v61)
v1 = (v1 + 1 rescue __num(v1) + 1)
v63 = v1
puts(v63)
v67 = v1
v1 = (v1 + 1 rescue __num(v1) + 1)
puts(v67)
v69 = v1
v1 -= 1
puts(v69)
v73 = (__php_true(v1) ? "yes" : 9223372036854775807)
puts(v73)
v75 = __to_i(v1)
puts(v75)
v77 = __to_f(v1)
puts(v77)
v79 = v1.to_s
puts(v79)
v81 = (!!__php_true(v1))
puts(v81)
v83 = Array(v1)
puts(v83)
