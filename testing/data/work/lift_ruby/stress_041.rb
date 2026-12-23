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
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
v17 = nil
v1 = 0
v65 = nil
v67 = (v65 == 2)
if v67
    while true
        break
        redo
        v47 = (0 < 4)
        break unless v47
        v49 = (0 == (-5))
        if v49
            next
        else
            v54 = (0 > 1)
            if v54
                break
            end
        end
        v44 = 0
        v57 = v44
        v44 = (v44 + 1 rescue __num(v44) + 1)
    end
end
Object.define_method(:f_2) do |*|
    v17 = 3
    v3 = ->(*) do
        return v1
    end
    v1 = 5
    return v57
end
v8 = f_2()
v17 = 4
begin
    v54 = (0 > 1)
    v10 = (v54 - v65)
    while true
        v34 = (0 == [])
        break unless v34
        return
        v47 = (0 < 4)
        v58 = v47
        v47 = (v47 + 1 rescue __num(v47) + 1)
        v63 = (Float::EPSILON..v58)
        v72 = v63.each(&0)
        v30 = 0
        v30 = (v30 + v72 rescue __js_op(:+, v30, v72))
        return
        v36 = v30
        v31 = 0
        v31 = (v31 + 1 rescue __num(v31) + 1)
    end
end while __js_true(2)
puts(v1)
