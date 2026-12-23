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
def __opaque(scope, text)
    eval(text, scope)
rescue SyntaxError
    nil
end
v1 = 0
v50 = [1, 2]
def late_35(v41 = nil, *v42, &blk_35)
    def inner_43(*)
        v44 = nil
        return v44
    end
    v6 = nil
    v16 = blk_35.call(v6)
    return v16
end
v51 = v50.map(&method(:late_35))
v44 = (2 + v51 rescue __js_op(:+, 2, v51))
v5 = proc do |v6|
    v1 = (v1 + v6)
end
v13 = v44.each(&v5)
def twice()
    v6 = nil
    v16 = yield(v6)
    v18 = yield(2)
    return v18
    v5 = proc do |v6|
        v1 = 0
        v1 = (v1 + v6)
    end
    if "a"
        v50 = [1, 2]
        v51 = v50.map(&method(:late_35))
        for v65, v66 in __pairs(v51)
            v28 = /^a.*z$/m
            puts(v28)
            v29 = nil
            v70 = (4 == v18)
            v24 = twice() do |v21|
                v1 = 0
                v22 = (v5 * v1)
                next v22
                return
                next
            end
            puts(v24)
            v25 = nil
            v32 = (v25...2)
            puts(v32)
            v39 = nil
            v68 = (v39 + v70 rescue __php_op(:+, v39, v70))
            puts(v29, v68)
        end
    end
end
v24 = twice() do |v21|
    v22 = (v5 * v1)
    next v22
    return
    next
end
puts(v24)
v25 = nil
v26 = :ok?
puts(v26)
v28 = /^a.*z$/m
puts(v28)
v29 = nil
v32 = (v25...2)
puts(v32)
return
v6 = nil
v8 = (v6 == method(:late_35))
if v8
    v66 = nil
    for v68 in __values(v66)
        v18 = 2
        v70 = (4 == v18)
        puts(v32)
        v39 = nil
        v68 = (v39 + v70 rescue __php_op(:+, v39, v70))
    end
end
seq_scope ||= binding
v34 = __opaque(seq_scope, "BEGIN { }")
