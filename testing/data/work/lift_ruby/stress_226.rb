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
v96 = nil
v88 = nil
v1 = 12
v2 = 5
v51 = (v1 >= v2 rescue __php_op(:>=, v1, v2))
v3 = (v51 + v2 rescue __php_op(:+, v51, v2))
puts(v3)
v5 = ("now a string" - v2 rescue __js_op(:-, "now a string", v2))
puts(v5)
v7 = (v1 * v2 rescue __php_op(:*, v1, v2))
puts(v7)
puts(v2)
v11 = (v1 % v2 rescue __php_op(:%, v1, v2))
puts(v11)
v120 = (1..4)
v129 = v120.each() do |v122|
    v41 = (v1 - v2 rescue __php_op(:-, v1, v2))
    v117 = (v41.nil? ? v122 : v41)
end
v87 = (6 + v129 rescue __js_op(:+, 6, v129))
v13 = (v1 ** v87 rescue __php_op(:**, v1, v87))
puts(v13)
v15 = (v1.to_s + v2.to_s)
puts(v15)
v17 = (v1 == v2)
puts(v17)
v19 = (v1 != v2)
puts(v19)
v1 = (v1 - 1 rescue __num(v1) - 1)
v65 = v1
puts(v65)
v66 = nil
v21 = (v1 == v66)
puts(v21)
v23 = (!v1.eql?(v2))
puts(v23)
puts(3)
v57 = (~v1 rescue ~__to_i(v1))
puts(v57)
v29 = (v1 > v2 rescue __php_op(:>, v1, v2))
puts(v29)
v31 = (v1 >= v2 rescue __php_op(:>=, v1, v2))
puts(v31)
v33 = (v1 >= v2 rescue __php_op(:>=, v1, v2))
puts(v33)
v35 = (__php_true(v1) && __php_true(v2))
puts(v35)
v37 = (__php_true(v1) || __php_true(v2))
puts(v37)
v39 = (!!__php_true(v1) ^ !!__php_true(v2))
puts(v39)
v41 = (v1 - v2 rescue __php_op(:-, v1, v2))
puts(v41)
v43 = (v1 | v2 rescue __php_op(:|, v1, v2))
puts(v43)
puts(v129)
v47 = (v1 << v2 rescue __php_op(:<<, v1, v2))
puts(v47)
v49 = (v1 >> v2 rescue __php_op(:>>, v1, v2))
puts(v49)
puts(v51)
v53 = (v1.nil? ? v2 : v1)
puts(v53)
v117 = false
v55 = (!v117)
puts(v55)
v56 = nil
puts(v57)
v59 = (+v1 rescue __num(v1))
puts(v59)
v61 = (+v1 rescue __num(v1))
puts(v61)
v1 = (v1 + 1 rescue __num(v1) + 1)
v63 = v1
puts(v63)
while __js_try(:<, (v88 = 0), 10)
    while __js_try(:<, (v96 = 0), v35)
        v96 = (v96 + 1 rescue __num(v96) + 1)
        v101 = 9223372036854775807
        while __js_true(v56)
            if __js_true("no")
                nxt_97 = true
                break
            else
                v111 = (v96 > 3 rescue __js_op(:>, v96, 3))
                if v111
                    brk_97 = true
                    break
                    v124 = (v61 == 2)
                    if v124
                        next
                    end
                end
            end
            v101 = (v101 + 1 rescue __num(v101) + 1)
        end
        if brk_97
            brk_97 = false
            break
        end
        if nxt_97
            nxt_97 = false
            next
        end
        v96 = (v96 + 1 rescue __num(v96) + 1)
    end
    v93 = v87
    v88 = (v88 + 1 rescue __num(v88) + 1)
end
v1 = (v1 - 1 rescue __num(v1) - 1)
v67 = v1
puts(v67)
v69 = v1
v1 = (v1 - 1 rescue __num(v1) - 1)
puts(v69)
v73 = (__php_true(v1) ? "yes" : "no")
puts(v73)
v81 = (!!__php_true(v1))
puts(v81)
v82 = nil
puts(v82)
v77 = __to_f(v1)
puts(v77)
return
v79 = v1.to_s
puts(v79)
v83 = Array(v1)
puts(v83)
v85 = __to_object(v1)
puts(v85)
