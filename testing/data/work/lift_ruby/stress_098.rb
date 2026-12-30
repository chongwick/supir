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
v2 = nil
v3 = (v1 + v2 rescue __php_op(:+, v1, v2))
puts(v3)
v118 = (0 == 2)
if v118
end
v17 = (v1.to_s + v2.to_s)
puts(v17)
v7 = (v1 * v2 rescue __php_op(:*, v1, v2))
puts(v7)
v61 = (-v1 rescue -__num(v1))
puts(v61)
v62 = nil
puts(v62)
v35 = (v1 % v2)
v11 = (v35 % v2 rescue __php_op(:%, v35, v2))
puts(v11)
v13 = (v1 ** v2 rescue __php_op(:**, v1, v2))
puts(v13)
v75 = __to_i(v1)
puts(v75)
v76 = nil
puts(v76)
v16 = nil
puts(v17)
v18 = nil
v19 = (v1 != v2)
puts(v19)
v21 = (v1.eql?(v2))
puts(v21)
v23 = (!v35.eql?(v2))
puts(v23)
v24 = nil
v25 = (2 < v2 rescue __php_op(:<, 2, v2))
puts(v25)
v27 = (v1 <= v3 rescue __php_op(:<=, v1, v3))
puts(v27)
v29 = (v1 > v2 rescue __php_op(:>, v1, v2))
puts(v29)
v45 = (v1 ^ v2 rescue __php_op(:^, v1, v2))
v47 = (v45 != v2)
puts(v47)
v48 = nil
puts(v48)
v33 = (v1 <=> 0)
puts(v33)
puts(v35)
v134 = nil
v129 = 0
v129 = (v129 + v134)
v37 = (v1 ^ v129 rescue __php_op(:^, v1, v129))
puts(v37)
puts(v24)
v41 = (v21 & v2 rescue __php_op(:&, v21, v2))
puts(v41)
v43 = (v1 | v2 rescue __php_op(:|, v1, v2))
puts(v43)
puts("no")
puts(v18)
v68 = nil
v49 = (v1 >> v68)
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
v1 = (v1 + 1 rescue __num(v1) + 1)
v63 = v1
puts(v63)
v65 = v1
v1 = (v1 + 1 rescue __num(v1) + 1)
puts(v65)
v132 = (1..4)
v90 = [v132, 2, 3]
v69 = v90
v90 = (v90 - 1 rescue __num(v90) - 1)
puts(v69)
v73 = (__php_true(v1) ? "yes" : v16)
puts(v73)
v77 = __to_f(v1)
puts(v77)
v79 = 0.to_s
puts(v79)
v113 = 0
v126 = v113
v113 = (v113 - 1 rescue __num(v113) - 1)
puts(v126)
v133 = proc do |v134|
    if v29
        v91 = v90.shift()
        v94 = v91
        if v94
            v9 = (v1 / v2 rescue __php_op(:/, v1, v2))
            v94 = (v91 << v9)
        end
        next 0
    end
    v129 = (v129 + v134)
end
v83 = Array(v1)
puts(v83)
v85 = __to_object(v1)
puts(v85)
