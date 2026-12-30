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
v15 = (v1.to_s + v2.to_s)
puts(v15)
v16 = nil
v3 = (v16 + v2 rescue __php_op(:+, v16, v2))
puts(v3)
v5 = (!!__js_true(v1) ^ !!__js_true(v2))
puts(v5)
v7 = (v1 | v2 rescue __php_op(:|, v1, v2))
puts(v7)
v79 = v1.to_s
v9 = (v79 / v2 rescue __php_op(:/, v79, v2))
puts(v9)
v11 = (v1 % v2 rescue __php_op(:%, v1, v2))
puts(v11)
v25 = (v1 < v2 rescue __php_op(:<, v1, v2))
puts(v25)
v26 = nil
v13 = (v1 ** v26 rescue __php_op(:**, v1, v26))
puts(v13)
puts(3)
v19 = (v1 - v2 rescue __php_op(:-, v1, v2))
puts(v19)
v20 = nil
v21 = (v1.eql?(v2))
puts(v21)
v22 = nil
v23 = (!v1.eql?(v2))
puts(v23)
v27 = (v1 <= v2 rescue __php_op(:<=, v1, v2))
puts(v27)
v29 = (v1 > v2 rescue __php_op(:>, v1, v2))
puts(v29)
puts(v22)
v92 = nil
v94 = (v92 != 2)
if v94
    while true
        v91 = proc do |v92|
            v33 = (v1 << v2 rescue __php_op(:<<, v1, v2))
            v87 = 0
            v87 = (v87 + v33)
        end
        v133 = (0 < 5)
        break unless v133
        v135 = (0 >> 2)
        if __python_true(v135)
            break
        end
        v130 = 0
        v130 = (v130 + 1 rescue __num(v130) + 1)
    end
end
v33 = (v1 << v2 rescue __php_op(:<<, v1, v2))
puts(v33)
puts("f")
v37 = (__php_true(v1) || __php_true(v2))
puts(v37)
v77 = __to_f(v1)
puts(v77)
v78 = nil
v39 = (!!__php_true(v1) ^ !!__php_true(v78))
puts(v39)
v41 = (v1 & v2)
puts(v41)
v57 = (+v1 rescue __num(v1))
v43 = (v1 | v57 rescue __php_op(:|, v1, v57))
puts(v43)
v45 = (v1 ^ v2 rescue __php_op(:^, v1, v2))
puts(v45)
v47 = (v1 << v2 rescue __php_op(:<<, v1, v2))
puts(v47)
v106 = proc do |v107|
    v108 = (v107 * 3)
    next v108
end
v124 = [10, 20, v106]
v49 = (v124 >> v2 rescue __php_op(:>>, v124, v2))
puts(v49)
v102 = 1
puts(v102)
v53 = (v1.nil? ? v2 : v1)
puts(v53)
v55 = (!v91)
puts(v55)
puts(v57)
v59 = (~v1 rescue ~__to_i(v1))
puts(v59)
v61 = (+v1 rescue __num(v1))
puts(v61)
v63 = v43
v43 = (v43 - 1 rescue __num(v43) - 1)
puts(v63)
v65 = v1
v1 = (v1 + 1 rescue __num(v1) + 1)
puts(v65)
puts(v41)
puts(20)
v73 = (__php_true(v1) ? "yes" : Float::MAX)
puts(v73)
puts(v20)
puts(v79)
v112 = :ok?
puts(v112)
v113 = nil
puts(v113)
v83 = Array(v1)
puts(v83)
v85 = __to_object(v1)
puts(v85)
