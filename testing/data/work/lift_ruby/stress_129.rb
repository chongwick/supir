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
def gen_33(*)
    v35 = nil
    v37 = nil
    v40 = nil
end
v41 = gen_33()
v7 = [v41]
v8 = { 2 => 2, (-Float::INFINITY) => v7 }
v13 = (1 - 1)
for v10, v11 in __pairs(v13)
    if method(:gen_33)
        next
    end
    v43 = nil
    v4 = [v43, method(:gen_33)]
    puts(v10, v4)
    while true
        v24 = [1, 2, v10]
        v25 = v24.shift()
        v28 = 2
        if v28
            for v13 in __values(v13)
                v13 = (1 - 1)
            end
            v28 = (v25 < v11)
        end
        break unless v7
        puts(v11)
    end
end
