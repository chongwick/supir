def __copy(value)
    Array === value || Hash === value ? value.dup : value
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
def __values(object)
    case object
    when nil then []
    when Hash then object.values
    when Array then object.dup
    when String then object.chars
    else object.respond_to?(:each) ? object : object.instance_variables.map { |name| object.instance_variable_get(name) }
    end
end
def __pairs(object)
    case object
    when Hash then object.to_a
    when nil, Array, String then __values(object).each_with_index.map { |item, index| [index, item] }
    else
        return object.instance_variables.map { |name| [name.to_s.delete_prefix("@"), object.instance_variable_get(name)] } unless object.respond_to?(:each)
        Enumerator.new do |sink|
            index = -1
            object.each { |item| sink.yield(index += 1, item) }
        end
    end
end
def inner_35(*)
    return 2
end
v1 = 1
v2 = __copy(v1)
v10 = [1, 2]
def late_27(v33 = nil, *v34)
    v38 = inner_35()
    return v38
end
v46 = late_27(4)
puts(v46)
v47 = nil
v38 = inner_35()
v13 = [v38]
v14 = { "a" => v10, v47 => v13 }
for v16, v17 in __pairs(v14)
    v42 = [1, 2]
    v43 = v42.map(&method(:late_27))
    puts(v43)
    v44 = nil
    for v19 in __values(v44)
        def twice()
            v63 = yield(1)
            v1 = "now a string"
            v2 = __copy(v1)
            puts(v1, v2)
            v6 = nil
            v65 = yield(v6)
            return v65
        end
        v19 = (v19 + 1 rescue __php_op(:+, v19, 1))
        v53 = nil
        v55 = (v53 == 2)
        if v55
            nxt_15 = true
            break
            v30 = late_27(1)
            next
        end
    end
    if nxt_15
        nxt_15 = false
        next
    end
    puts(v1, v2)
    v6 = nil
    v65 = v6
    puts(10, v65)
end
v1 = (v1 + 4 rescue __php_op(:+, v1, 4))
v21 = (v19.nil? ? 2 : v19)
if __php_true(v21)
    return
end
v1 = "now a string"
puts(v1, v2)
v6 = nil
